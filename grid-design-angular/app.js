var app = angular.module("roleApp", []);

app.controller("roleCtrl", function ($scope) {
  $scope.roles = [
    {
      role: "Product Owner",
      status: "Inactive",
      name: "Aarav Mehta",
      date: "23rd Sep 2024",
    },
    {
      role: "Consultant",
      status: "Inactive",
      name: "Neha Sharma",
      date: "10th Sep 2024",
    },
    {
      role: "Team Lead",
      status: "Inactive",
      name: "Rohit Verma",
      date: "12th Sep 2024",
    },
    {
      role: "DevOps Engineer",
      status: "active",
      name: "Sandeep Kumar",
      date: "22nd Sep 2024",
    },
    {
      role: "Project Manager",
      status: "Inactive",
      name: "Ankit Jain",
      date: "15th Sep 2024",
    },
    {
      role: "Business Analyst",
      status: "active",
      name: "Pooja Yadav",
      date: "18th Sep 2024",
    },
  ];

  $scope.sortColumn = "role";
  $scope.reverseSort = false;

  $scope.sortBy = function (column) {
    if ($scope.sortColumn === column) {
      $scope.reverseSort = !$scope.reverseSort;
    } else {
      $scope.sortColumn = column;
      $scope.reverseSort = false;
    }
  };
});
