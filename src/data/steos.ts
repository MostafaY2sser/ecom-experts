
import { Step } from "@/types/product";
import cameraIcon from "@/assets/icons/camera.svg";
import vectorICon from "@/assets/icons/vector.svg";
import sensorIcon from "@/assets/icons/sensor.svg";
import extraIcon from "@/assets/icons/extra.svg";


export const steps: Step[] = [
    {
        id: 1,
        key: "cameras",
        title: "Choose your cameras",
        current: true,
        selectedCount: 0,
        icon: cameraIcon,
    },
    {
        id: 2,
        key: "plans",
        title: "Choose your plan",
        current: false,
        selectedCount: 0,
        icon: vectorICon,
    },
    {
        id: 3,
        key: "sensors",
        title: "Choose your sensors",
        current: false,
        selectedCount: 0,
        icon: sensorIcon,
    },
    {
        id: 4,
        key: "accessories",
        title: "Add extra protection",
        current: false,
        selectedCount: 0,
        icon: extraIcon,
    },
];