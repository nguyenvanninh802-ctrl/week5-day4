var app = angular.module("myApp", ["ngRoute"]);

app.config(function($routeProvider) {
    $routeProvider
        .when("/", {
            templateUrl: "product-list.html",
            controller: "ProductController"
        })
        .when("/products/:id", {
            templateUrl: "product-detail.html",
            controller: "ProductDetailController"
        })
        .otherwise({ redirectTo: "/" });
});


var products = [
    { id: 0, name: "iPhone 15", price: 20000000 },
    { id: 1, name: "Samsung Galaxy S24", price: 18000000 },
    { id: 2, name: "Xiaomi 14", price: 9000000 }
];


app.controller("ProductController", function($scope, $location) {
    $scope.products = products;

    $scope.isActiveProduct = function(productId) {
        return $location.path() === "/products/" + productId;
    };
});


app.controller("ProductDetailController", function($scope, $routeParams) {
    var productId = $routeParams.id;
    $scope.product = products[productId];
});


app.run(function($rootScope, $location) {
    $rootScope.isActive = function(viewLocation) {
        return viewLocation === $location.path();
    };
});