var app = angular.module("cardApp", []);

app.controller("cardController", function ($scope) {
  $scope.users = [
    { name: "SHREYA KHANNA", status: "Active", date: new Date(2025, 8, 24) },
    { name: "SHIPRA SINGH", status: "Active", date: new Date(2025, 8, 24) },
    {
      name: "AYUSH KUMAR SHUKLA",
      status: "Active",
      date: new Date(2025, 8, 24),
    },
    { name: "RIYA SHARMA", status: "Inactive", date: new Date(2025, 8, 24) },

    { name: "Sunny Singh", status: "Active", date: new Date(2025, 8, 24) },
    { name: "RIYA SINGH", status: "Inactive", date: new Date(2025, 8, 24) },
    { name: "AKHIL SINGH", status: "Active", date: new Date(2025, 8, 24) },
    { name: "System", status: "Inactive", date: new Date(2025, 8, 24) },

    { name: "VARUN Joshi", status: "Inactive", date: new Date(2025, 8, 24) },
    { name: "KARAN Khan", status: "Active", date: new Date(2025, 8, 24) },
    { name: "SHIPRA Shah", status: "Active", date: new Date(2025, 8, 24) },
    { name: "ADHYA Kumar", status: "Inactive", date: new Date(2025, 8, 24) },

    { name: "JANE DOE", status: "Active", date: new Date(2025, 8, 24) },
    {
      name: "Vivvvva",
      status: "Inactive",
      date: new Date(2025, 8, 24),
    },
    { name: "Kiya", status: "Inactive", date: new Date(2025, 8, 24) },
    { name: "Ishaan Agarwal", status: "Active", date: new Date(2025, 8, 24) },
  ];
});
