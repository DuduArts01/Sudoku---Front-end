// icons
import { FaSmile } from "react-icons/fa";

// components
import Grid from "../components/grid";

export default function EasySudoku(){
    return (
        <main className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-slate-100 px-4 py-8 text-slate-900 sm:gap-6 sm:py-12">
            <h1 className="flex items-center justify-center gap-2 text-2xl font-bold tracking-tight sm:text-3xl">
                <span>Modo Fácil</span>
                <FaSmile aria-hidden="true" className="text-emerald-600" />
            </h1>
    
            <Grid />
        </main>
    )
}