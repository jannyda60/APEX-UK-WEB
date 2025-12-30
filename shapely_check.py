
import json
from pyproj import CRS, Transformer
from shapely.geometry import Point, Polygon

def check_point_in_geojson(geojson_path, lon, lat):
    """
    Checks if a given point (lon, lat) is inside any polygon of a GeoJSON file.
    """
    try:
        # 1. Load the GeoJSON file
        with open(geojson_path, 'r') as f:
            data = json.load(f)
    except FileNotFoundError:
        print(f"Error: No se encontró el archivo en: {geojson_path}")
        return
    except json.JSONDecodeError:
        print(f"Error: El archivo no es un JSON válido: {geojson_path}")
        return

    # 2. Define CRSs and create transformer
    # Source CRS for the point
    source_crs = CRS("EPSG:4326")
    # Destination CRS from the GeoJSON file's 'crs' property if it exists
    try:
        dest_crs_name = data['crs']['properties']['name']
        # The name is like "urn:ogc:def:crs:EPSG::3763", we extract "EPSG:3763"
        dest_crs_code = dest_crs_name.split(':')[-1]
        dest_crs = CRS(f"EPSG:{dest_crs_code}")
    except (KeyError, IndexError):
        print("Advertencia: No se encontró un SRC válido en el GeoJSON. Asumiendo EPSG:3763 como se solicitó.")
        dest_crs = CRS("EPSG:3763")

    transformer = Transformer.from_crs(source_crs, dest_crs, always_xy=True)

    # 3. Transform the point
    # Note: pyproj transformer expects (longitude, latitude)
    transformed_x, transformed_y = transformer.transform(lon, lat)
    point_to_check = Point(transformed_x, transformed_y)

    # 4. Iterate through features and check for intersection
    is_inside = False
    for feature in data['features']:
        geom = feature.get('geometry')
        if not geom or geom.get('type') != 'Polygon':
            continue

        # Create a Shapely Polygon from the coordinates
        # The first item in the coordinates list is the exterior ring
        try:
            polygon = Polygon(geom['coordinates'][0])
            if point_to_check.within(polygon):
                is_inside = True
                break
        except Exception as e:
            # This can happen with malformed polygons
            print(f"Advertencia: Se encontró una geometría de polígono no válida, saltando. Error: {e}")
            continue

    # 5. Print the final result
    if is_inside:
        print("Resultado: El punto (Verba 2) SÍ se encuentra dentro del perímetro urbano.")
    else:
        print("Resultado: El punto (Verba 2) NO se encuentra dentro del perímetro urbano.")

if __name__ == "__main__":
    geojson_file = "/home/janny-empresa/perimetrourbanocidade.geojson"
    lon_coord = -8.453898
    lat_coord = 40.521848
    check_point_in_geojson(geojson_file, lon_coord, lat_coord)
