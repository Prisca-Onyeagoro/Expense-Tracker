"use client";
import {
  format,
  addMonths,
  addYears,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  isToday,
  isSameMonth,
  eachDayOfInterval,
} from "date-fns";
import { ArrowBigLeft, ArrowBigRight } from "lucide-react";

import React from "react";

const Calender = () => {
  const [currentMonth, setCurrentMonth] = React.useState(new Date());

  const Monthstart = startOfMonth(currentMonth);
  const Monthend = endOfMonth(currentMonth);
  const Weekstart = startOfWeek(Monthstart);
  const Weekend = endOfWeek(Monthend);

  const days = eachDayOfInterval({ start: Weekstart, end: Weekend });

  const Weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const NextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  const prevMonth = () => {
    setCurrentMonth(subMonths(currentMonth, 1));
  };

  const Today = () => {
    setCurrentMonth(new Date());
  };

  return (
    <>
      <div className="mt-10">
        <div className="max-w-md flex flex-col h-100 rounded-4xl bg-gray-700 shadow-lg pt-4">
          <div className=" flex-row space-x-3.5 w-52 mx-auto mt-4 py-2 flex justify-center rounded-full bg-white font-bold">
            <span onClick={prevMonth}>
              <ArrowBigLeft />
            </span>
            <div>{format(currentMonth, "MMMM, yyy")}</div>
            <span onClick={NextMonth}>
              <ArrowBigRight />{" "}
            </span>
          </div>
          <div
            onClick={Today}
            className="w-28 mx-auto mt-4 py-2 flex justify-center rounded-full bg-white font-bold"
          >
            Today
          </div>
          <div className="grid grid-cols-7 px-3.5 mt-3.5">
            {Weekdays.map((week) => (
              <div key={week}>
                <span className=" font-bold">{week}</span>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 px-3.5 space-y-5 mt-3.5">
            {days.map((day, i) => {
              return (
                <div
                  key={i}
                  className={`flex justify-center items-center h-5 w-5 rounded-full ${
                    isSameMonth(day, currentMonth)
                      ? "text-gray-200"
                      : "text-gray-600"
                  } ${
                    isToday(day) ? "bg-green-500 text-shadow-white p-3" : ""
                  }`}
                >
                  <span>{format(day, "d")}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default Calender;
