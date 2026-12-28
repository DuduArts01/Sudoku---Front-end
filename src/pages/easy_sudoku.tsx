// React
import { useState } from "react";
import { useNavigate } from "react-router-dom";

// icons
import { FaSmile } from "react-icons/fa";

// components
import Grid from "../components/grid";
import NumberPad from "../components/numbers_pad";
import BackButton from "../components/back_button";
import ConfirmExitModal from "../components/confirm_exit_modal";

// import mock
import { grid_resp, grid_show } from "../data/grid_mock";

export default function EasySudoku(){
    const navigate = useNavigate();
    const [isExitModalOpen, setIsExitModalOpen] = useState(false);

    return (
        <main className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-slate-100 px-4 py-8 text-slate-900 sm:gap-6 sm:py-12">
            <BackButton onClick={() => setIsExitModalOpen(true)} />
            
            <h1 className="flex items-center justify-center gap-2 text-2xl font-bold tracking-tight sm:text-3xl">
                <span>Modo Fácil</span>
                <FaSmile aria-hidden="true" className="text-emerald-600" />
            </h1>
    
            <Grid 
                number={ grid_resp } 
                show={ grid_show } 
            />

            <NumberPad />

            <ConfirmExitModal
                isOpen={isExitModalOpen}
                onCancel={() => setIsExitModalOpen(false)}
                onConfirm={() => navigate("/")}
            />
        </main>
    )
}