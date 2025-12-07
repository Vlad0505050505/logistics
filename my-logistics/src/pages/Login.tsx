import { Link } from "react-router-dom";

export default function Login() {
    return (
       
        <div className="max-w-6xl mx-auto p-6">
            <h2 className="text-2xl mb-4">Вхід / Реєстрація</h2>
            <div className=" max-w-md mx-auto">
            <form className="space-y-3">
            <div><label>Електронна пошта</label><input className="w-full mt-1 p-2 border rounded" type="email" /></div>
            <div><label>Пароль</label><input className="w-full mt-1 p-2 border rounded" type="password" /></div>
            <div className="flex gap-3">
                <button className="btn-primary">Увійти</button>
                <Link to="/registration"><button className="btn-secondary" type="button">Реєстрація</button></Link>
            </div>
            </form>
        </div>
        </div>
       
    );
}