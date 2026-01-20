
import React, { useState } from 'react';
import { supabase } from '../services/supabase';
import { useNavigate } from 'react-router-dom';

const AuthPage: React.FC = () => {
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLogin, setIsLogin] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            if (isLogin) {
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });
                if (error) throw error;
                // Navigation will be handled by App.tsx onAuthStateChange
            } else {
                const { data, error } = await supabase.auth.signUp({
                    email,
                    password,
                });
                if (error) throw error;

                if (data.user && !data.session) {
                    setError("Registro exitoso. Por favor revisa tu email para confirmar tu cuenta.");
                    return;
                }
                // If session exists, App.tsx will navigate
            }
        } catch (err: any) {
            console.error("Auth error:", err);
            setError(err.message || "Ha ocurrido un error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center overflow-hidden bg-background-light dark:bg-background-dark">
            {/* Background Shapes */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="organic-shape bg-primary w-[300px] h-[300px] rounded-full -top-20 -left-20 opacity-20"></div>
                <div className="organic-shape bg-[#114b3d] w-[400px] h-[400px] rounded-full bottom-[-10%] right-[-10%] opacity-20"></div>
            </div>

            <div className="relative z-10 w-full max-w-[400px] p-8 flex flex-col bg-background-light dark:bg-background-dark shadow-2xl rounded-2xl border border-slate-200 dark:border-slate-800">
                <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
                    {isLogin ? 'Bienvenido de nuevo' : 'Crear cuenta'}
                </h1>
                <p className="text-slate-600 dark:text-slate-400 mb-8">
                    {isLogin ? 'Ingresa tus credenciales para continuar' : 'Únete a nuestra comunidad hoy mismo'}
                </p>

                {error && (
                    <div className={`px-4 py-3 rounded relative mb-4 border ${error.includes('exitoso') ? 'bg-green-100 border-green-400 text-green-700' : 'bg-red-100 border-red-400 text-red-700'}`} role="alert">
                        <span className="block sm:inline">{error}</span>
                    </div>
                )}

                <form onSubmit={handleAuth} className="flex flex-col gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Email</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full rounded-xl bg-slate-100 dark:bg-[#1E2328] border-none px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary"
                            placeholder="tu@email.com"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Contraseña</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full rounded-xl bg-slate-100 dark:bg-[#1E2328] border-none px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary"
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="mt-4 w-full rounded-2xl bg-primary text-white font-bold py-4 shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Procesando...' : (isLogin ? 'Iniciar Sesión' : 'Registrarse')}
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <button
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary transition-colors"
                    >
                        {isLogin ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Inicia sesión'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;
