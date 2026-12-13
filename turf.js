// JavaScript Document
var map = L.map('map').setView([35, 51], 5);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',     
			{attribution: '&copy; OpenStreetMap contributors'}
).addTo(map);

var point = turf.point([51,35]);

var geometry = {
 "type": "Point",
 "coordinates": [50, 32]
};

var feature = turf.feature(geometry);

var line = turf.lineString([[50, 30], [51, 32]]);

var polygon2 = turf.polygon([[[49, 30], [50, 30], [50, 31], [49, 31], [49,30]]], { name: 'poly1' });

var multiPt = turf.multiPoint([[52,33],[52,34]]);

var collection = turf.geometryCollection([point.geometry, line.geometry]);

var randPoints = turf.randomPoint(30, {bbox: [50, 30, 70, 50]});

var extent = [0, 30, 20, 50];
var cellWidth = 50;
var pointGrid = turf.pointGrid(extent, cellWidth, {units: 'miles'});

var polygon3 = turf.polygon([[[112, -21], [116, -36], [146, -39], [153, -24], [133, -10], [112, -21]]]);
var mask = turf.polygon([[[90, -55], [170, -55], [170, 10], [90, 10], [90, -55]]]);
var masked = turf.mask(polygon3, mask);
var maskpolygon = L.geoJSON(masked, {
    style: {
        color: 'orange',
        fillColor: 'orange',
        fillOpacity: 0.2
    }
}).addTo(map);

var pointCollection = turf.featureCollection([
 turf.point([10.195312, 43.755225]), turf.point([10.404052, 43.8424511]),
 turf.point([10.579833, 43.659924]), turf.point([10.360107, 43.516688]),
 turf.point([10.14038, 43.588348]), turf.point([10.195312, 43.755225])
]);

//L.geoJSON(pointCollection).addTo(map);
//L.geoJSON(line).addTo(map);
//L.geoJSON(polygon2).addTo(map);
//L.geoJSON(polygon3).addTo(map);
//L.geoJSON(multiPt).addTo(map);
//L.geoJSON(randPoints).addTo(map);


var polygon1 = turf.polygon([[
    [49, 29],
    [55, 29],
    [55, 36],
    [49, 36],
    [49, 29]
]]);
var area = turf.area(polygon1);
var point1 = turf.point([48,36]);
var point2 = turf.point([50,30]);

var distance = turf.distance(point1, point2, {units: 'miles'});

var isPointInPolygon = turf.booleanPointInPolygon(point, polygon1);

var buffered = turf.buffer(point, 50, {units: 'meters'});

var converted1 = turf.toWgs84(point1);
var converted2 = turf.toMercator(point2);

var options1 = {tolerance: 0.01, highQuality: false};
var simplified = turf.simplify(polygon1, options1);

var poly1 = turf.polygon([
    [
        [49, 30],
        [52, 30],
        [52, 33],
        [49, 33],
        [49, 30]
    ]
]);


var poly2 = turf.polygon([[
	[51, 31],
    [54, 31],
    [54, 34],
    [51, 34],
    [51, 31]]
]);
var intersection = turf.intersect(poly1, poly2);

var union = turf.union(poly1, poly2);

var points = turf.featureCollection([
    turf.point([50, 32]),
    turf.point([51, 33]),
    turf.point([52, 34]),
    turf.point([53, 32]),
    turf.point([54, 34]),
    turf.point([55.5, 34])
]);

var ptsWithin = turf.pointsWithinPolygon(points, polygon1);

var nearest = turf.nearestPoint(point, pointCollection);

//Add a random property to each point
turf.featureEach(randPoints, function(point) {
point.properties.CoVal = Math.random() * 50;
});
var options2 = {gridType: 'point', property: 'CoVal', units: 'miles'};
var grid = turf.interpolate(randPoints, 100, options2);

var hull = turf.convex(points);

var polygonLayer = L.geoJSON(polygon1, {
    style: {
        color: 'black',
        weight: 2,
        fillOpacity: 0.05
    }
}).addTo(map);


var pointLayer = L.geoJSON(point, {
    pointToLayer: function(feature, latlng) {
        return L.circleMarker(latlng, {
            radius: 7,
            color: 'red',
            fillColor: 'red',
            fillOpacity: 1
        });
    }
}).addTo(map);


var distancePoints = L.geoJSON(
    turf.featureCollection([point1, point2]),
    {
        pointToLayer: function(feature, latlng) {
            return L.circleMarker(latlng, {
                radius: 7,
                color: 'blue',
                fillColor: 'blue',
                fillOpacity: 1
            });
        }
    }
).addTo(map);

var bufferLayer = L.geoJSON(buffered, {
    style: {
        color: 'orange',
        fillColor: 'orange',
        fillOpacity: 0.3
    }
}).addTo(map);


var simplifyLayer = L.geoJSON(simplified, {
    style: {
        color: 'purple',
        weight: 3,
        dashArray: '5,5',
        fillOpacity: 0
    }
}).addTo(map);


var poly1Layer = L.geoJSON(poly1, {
    style: {
        color: 'blue',
        fillColor: 'blue',
        fillOpacity: 0.15
    }
}).addTo(map);


var poly2Layer = L.geoJSON(poly2, {
    style: {
        color: 'red',
        fillColor: 'red',
        fillOpacity: 0.15
    }
}).addTo(map);


var intersectionLayer = L.geoJSON(intersection, {
    style: {
        color: 'green',
        fillColor: 'green',
        fillOpacity: 0.7
    }
}).addTo(map);


var unionLayer = L.geoJSON(union, {
    style: {
        color: 'purple',
        fillColor: 'purple',
        fillOpacity: 0.1
    }
}).addTo(map);


var pointsLayer = L.geoJSON(points, {
    pointToLayer: function(feature, latlng) {
        return L.circleMarker(latlng, {
            radius: 5,
            color: 'darkblue',
            fillColor: 'cyan',
            fillOpacity: 1
        });
    }
}).addTo(map);


var ptsWithinLayer = L.geoJSON(ptsWithin, {
    pointToLayer: function(feature, latlng) {
        return L.circleMarker(latlng, {
            radius: 8,
            color: 'green',
            fillColor: 'lime',
            fillOpacity: 1
        });
    }
}).addTo(map);


var collectionLayer = L.geoJSON(pointCollection, {
    pointToLayer: function(feature, latlng) {
        return L.circleMarker(latlng, {
            radius: 5,
            color: 'brown',
            fillColor: 'yellow',
            fillOpacity: 1
        });
    }
}).addTo(map);


var nearestLayer = L.geoJSON(nearest, {
    pointToLayer: function(feature, latlng) {
        return L.circleMarker(latlng, {
            radius: 10,
            color: 'black',
            fillColor: 'yellow',
            fillOpacity: 1
        });
    }
}).addTo(map);


var randomLayer = L.geoJSON(randPoints, {
    pointToLayer: function(feature, latlng) {
        return L.circleMarker(latlng, {
            radius: 4,
            color: 'darkorange',
            fillColor: 'orange',
            fillOpacity: 0.8
        });
    }
}).addTo(map);


var gridLayer = L.geoJSON(grid, {
    pointToLayer: function(feature, latlng) {
        return L.circleMarker(latlng, {
            radius: 6,
            color: 'purple',
            fillColor: 'magenta',
            fillOpacity: 0.6
        });
    }
}).addTo(map);


var hullLayer = L.geoJSON(hull, {
    style: {
        color: 'brown',
        weight: 3,
        fillColor: 'brown',
        fillOpacity: 0.15
    }
}).addTo(map);


var convertedLayer = L.geoJSON(converted1, {
    pointToLayer: function(feature, latlng) {
        return L.circleMarker(latlng, {
            radius: 9,
            color: 'darkgreen',
            fillColor: 'white',
            fillOpacity: 1
        });
    }
}).addTo(map);



var options3 = {numberOfClusters: 3};
var clustered = turf.clustersKmeans(randPoints, options3);

var clusterStyles = [
    "#ff7800",
    "#007800",
    "#ffff00"
];

var clusteredLayer = L.geoJSON(clustered, {
    pointToLayer: function(feature, latlng) {
        var clusterNumber = feature.properties.cluster;

        return L.circleMarker(latlng, {
            radius: 8,
            color: "#000",
            weight: 1,
            fillColor: clusterStyles[clusterNumber],
            fillOpacity: 0.8
        });
    }
}).addTo(map);


var center = turf.center(pointCollection);

var centerLayer = L.geoJSON(center, {
    pointToLayer: function(feature, latlng) {
        return L.circleMarker(latlng, {
            radius: 10,
            color: "black",
            fillColor: "red",
            fillOpacity: 1
        });
    }
}).addTo(map);


var randPoints1 = turf.randomPoint(30, {
    bbox: [-70, 40, -60, 60]
});

var voronoiPolygons = turf.voronoi(randPoints1, {
    bbox: [-70, 40, -60, 60]
});

var voronoiLayer = L.geoJSON(voronoiPolygons, {
    style: {
        color: "blue",
        weight: 2,
        fillColor: "cyan",
        fillOpacity: 0.2
    }
}).addTo(map);



for (var i = 0; i < randPoints.features.length; i++) {
    randPoints.features[i].properties.z =
        ~~(Math.random() * 9);
}

var tin = turf.tin(randPoints, 'z');

var tinLayer = L.geoJSON(tin, {
    style: {
        color: "red",
        weight: 2,
        fillColor: "orange",
        fillOpacity: 0.3
    }
}).addTo(map);


for (var i = 0; i < pointGrid.features.length; i++) {
    pointGrid.features[i].properties.temperature =
        Math.random() * 10;
}

var breaks = [0,1,2,3,4,5,6,7,8,9,10];

var lines = turf.isolines(pointGrid, breaks, {
    zProperty: 'temperature'
});

var isolinesLayer = L.geoJSON(lines, {
    style: {
        color: "red",
        weight: 2
    }
}).addTo(map);


// Layer Control

var overlays = {
    "Main Polygon": polygonLayer,
    "Main Point": pointLayer,
    "Distance Points": distancePoints,
    "Buffer": bufferLayer,
    "Simplified Polygon": simplifyLayer,
    "Polygon 1": poly1Layer,
    "Polygon 2": poly2Layer,
    "Intersection": intersectionLayer,
    "Union": unionLayer,
    "Points": pointsLayer,
    "Points Within Polygon": ptsWithinLayer,
    "Point Collection": collectionLayer,
    "Nearest Point": nearestLayer,
    "Random Points": randomLayer,
    "Interpolation": gridLayer,
    "Convex Hull": hullLayer,
    "Masked Polygon": maskpolygon,
    "K-Means Clustering": clusteredLayer,
    "Center": centerLayer,
    "Voronoi": voronoiLayer,
    "TIN": tinLayer,
    "Isolines": isolinesLayer
};

L.control.layers(null, overlays).addTo(map);