"use strict";

/*
   New Perspectives on HTML5 and CSS3, 8th Edition
   Tutorial 10
   Tutorial Case

   Author: Steven Cargill
   Date:  12/1/2025
   Filename:   lht_calendar.js
*/

/* Set the date displayed in the calendar */
var thisDay = new Date("September 24, 2021");

/* Write the calendar to the element with the id "calendar" */
document.getElementById("calendar").innerHTML = createCalendar(thisDay);

/* Function to generate the calendar table */
function createCalendar(calDate) {
  var calendarHTML = "<table id='calendar_table'>";
  calendarHTML += calCaption(calDate);
  calendarHTML += calWeekdayRow();
  calendarHTML += calDays(calDate);
  calendarHTML += "</table>";
  return calendarHTML;
}

/* Function to write the calendar caption */
function calCaption(calDate) {
  var monthName = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  var thisMonth = calDate.getMonth();
  var thisYear = calDate.getFullYear();

  return "<caption>" + monthName[thisMonth] + " " + thisYear + "</caption>";
}

/* Function to write a table row of weekday abbreviations */
function calWeekdayRow() {
  var dayName = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  var rowHTML = "<tr>";

  for (var i = 0; i < dayName.length; i++) {
    rowHTML += "<th class='calendar_weekdays'>" + dayName[i] + "</th>";
  }

  rowHTML += "</tr>";
  return rowHTML;
}

/* Function to write table rows for each day of the month */
function calDays(calDate) {
  var htmlCode = "";

  var totalDays = daysInMonth(calDate);

  var day = new Date(calDate.getFullYear(), calDate.getMonth(), 1);
  var weekDay = day.getDay();

  var highlightDay = calDate.getDate();

  htmlCode += "<tr>";

  // ✅ Blank cells before the 1st of the month
  for (var i = 0; i < weekDay; i++) {
    htmlCode += "<td class='calendar_dates calendar_blank'>&nbsp;</td>";
  }

  // ✅ Cells for each day
  for (var d = 1; d <= totalDays; d++) {
    day.setDate(d);
    weekDay = day.getDay();

    if (weekDay === 0 && d !== 1) {
      htmlCode += "</tr><tr>";
    }

    if (d === highlightDay) {
      htmlCode +=
        "<td class='calendar_dates' id='calendar_today'>" + d + "</td>";
    } else {
      htmlCode += "<td class='calendar_dates'>" + d + "</td>";
    }
  }

  // ✅ Blank cells after the last day to finish the row
  if (weekDay !== 6) {
    for (var j = weekDay + 1; j <= 6; j++) {
      htmlCode += "<td class='calendar_dates calendar_blank'>&nbsp;</td>";
    }
  }

  htmlCode += "</tr>";
  return htmlCode;
}

/* Function to calculate the number of days in the month */
function daysInMonth(calDate) {
  var dayCount = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  var thisYear = calDate.getFullYear();
  var thisMonth = calDate.getMonth();

  if (thisYear % 4 === 0) {
    if (thisYear % 100 != 0 || thisYear % 400 === 0) {
      dayCount[1] = 29;
    }
  }

  return dayCount[thisMonth];
}
