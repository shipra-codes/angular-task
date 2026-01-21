var app = angular.module("formApp", []);

app.controller("FormController", function ($scope) {
  $scope.formData = {
    active: false,
  };

  $scope.today = new Date().toISOString().split("T")[0];

  $scope.submitForm = function (form) {
    if (form.$valid) {
      console.log($scope.formData);
      alert("Form submitted successfully");
    } else {
      alert("Please correct the errors in the form");
    }
  };
});
