import React from 'react'
import MainLayout from '../MainLayout/MainLayout';
import HomePage from '../HomePage/HomePage';
import Dashboard from '../Dashboard/Dashboard';
import TaskForm from '../TaskForm/TaskForm';
import AlgorithmSelector from '../AlgorithmSelector/AlgorithmSelector';
import ScheduleView from '../ScheduleView/ScheduleView';
import StatsView from '../StatsView/StatsView';
import About from '../About/About';
import { createBrowserRouter } from 'react-router-dom';

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
        {
            path:"/",
            element:<HomePage></HomePage>
        },
        {
            path:"/dashboard",
            element:<Dashboard></Dashboard>
        },
        {
            path:"/add-task",
            element:<TaskForm></TaskForm>
        },
        {
            path:"/edit-task/:id",
            element:<TaskForm></TaskForm>
        },
        {
            path:"/select-algorithm",
            element:<AlgorithmSelector></AlgorithmSelector>
        },
        {
            path:"/schedule",
            element:<ScheduleView></ScheduleView>
        },
        {
            path:"/stats",
            element:<StatsView></StatsView>
        },
        {
            path:"/about",
            element:<About></About>
        }
    ]
  },
]);
