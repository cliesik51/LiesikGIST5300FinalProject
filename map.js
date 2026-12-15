var Main;

// Import modules from the ArcGIS API
import Map from "https://js.arcgis.com/5.1/@arcgis/core/Map.js";
import MapView from "https://js.arcgis.com/5.1/@arcgis/core/views/MapView.js";
import FeatureLayer from "https://js.arcgis.com/5.1/@arcgis/core/layers/FeatureLayer.js";
import LayerList from "https://js.arcgis.com/5.1/@arcgis/core/widgets/LayerList.js";
import Legend from "https://js.arcgis.com/5.1/@arcgis/core/widgets/Legend.js";
import Search from "https://js.arcgis.com/5.1/@arcgis/core/widgets/Search.js";

// Create new 2D map with hybrid imagery basemap
Main = (function () {
    const map = new Map({
        basemap: "hybrid"
    });

    // Create map view centered in Laramie County, Wyoming
    const view = new MapView({
        container: "map",
        map: map,
        center: [-104.67750, 41.30315],
        zoom: 10,
        // Make the pop-ups dock in the bottom right corner to clean up map visibility.
        popup: {
            dockEnabled: true,
            dockOptions: {
                breakpoint: false,
                position: "bottom-right"

            }
        },
    });

    // Add feature layers to the map via RestURLs 
    // (Note: Symbology won't have to be set, the script will use the service's published symbology)
    const initMap = function () {
        const countyBoundary = new FeatureLayer({
            url: "https://maps.laramiecounty.com/arcgis/rest/services/TEST/CountyBoundary/MapServer/0",
            title: "County Boundary"
        });

        const citiesAndTowns = new FeatureLayer({
            url: "https://maps.laramiecounty.com/arcgis/rest/services/TEST/IncorporatedAreas/MapServer/0",
            title: "Cities and Towns"
        });

        const parks = new FeatureLayer({
            url: "https://maps.laramiecounty.com/arcgis/rest/services/TEST/ParkBoundaries/MapServer/0",
            title: "Park Boundaries",
            popupTemplate: {
                title: "{Name}",
                content: "<strong>Park Type:</strong> {Type}" +
                    "<br><strong>Address:</strong> {Address}"
            }
        });

        const curtGowdyTrails = new FeatureLayer({
            url: "https://maps.laramiecounty.com/arcgis/rest/services/TEST/CurtGowdyTrails/MapServer/0",
            title: "Curt Gowdy Trails",
            popupTemplate: {
                title: "{Name}",
                content: "<strong>Difficulty:</strong> {Difficulty}" +
                    "<br><strong>Length (Miles):</strong> {Miles}" +
                    "<br><strong>Use:</strong> {Trail_Use_}" +
                    "<br><strong>Surface:</strong> {Surface}"
            }
        });

        const greenway = new FeatureLayer({
            url: "https://maps.laramiecounty.com/arcgis/rest/services/TEST/CheyenneGreenway/MapServer/0",
            title: "Cheyenne Greenway",
            popupTemplate: {
                title: "{project}",
                content: "<strong>Segment Name:</strong> {location}" +
                    "<br><strong>Length (Miles):</strong> {miles}"
            }
        });

        const activities = new FeatureLayer({
            url: "https://maps.laramiecounty.com/arcgis/rest/services/TEST/Activities/MapServer/0",
            title: "Recreation Activities",
            popupTemplate: {
                title: "Recreation Activity",
                content: "<strong>Activity:</strong> {type}"
            }
        });

        // Add layers to map. Create layers variable for loop control to add layers to the map in the order defined in the layers variable.
        // This will automate changes to the map if layers are added or removed.
        const layers = [
            countyBoundary,
            citiesAndTowns,
            parks,
            curtGowdyTrails,
            greenway,
            activities
        ];
        
        layers.forEach((layer) => {
            map.add(layer);
        });

        // Add search function to the map. It will search based off of the park boundaries layer.
        const searchWidget = new Search({
            view: view,
            includeDefaultSources: false,
            sources: [{
                layer: parks,
                searchFields: ["Name"],
                displayField: "Name",
                name: "Parks",
                placeholder: "Search park names",
                exactMatch: false
            }]
        });

        view.ui.add(searchWidget, "top-left");

        // Add Legend and Layer List  items to the map. They will follow the same order as defined in the "map.add" section.
        const layerList = new LayerList({
            view: view
        });
        view.ui.add(layerList, "top-right");

        const legend = new Legend({
            view: view
        });
        view.ui.add(legend, "bottom-left");
    };

    initMap();

})();
