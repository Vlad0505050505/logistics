import { Button, Input } from "antd";
import { Link } from "react-router-dom";

export default function Sign() {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-2xl mb-4">Вхід</h2>
      <div className="max-w-md mx-auto">
        <form className="space-y-3">
          <label htmlFor="name">Вкажть логін</label>
          <Input id="name" type="text" />

          <label htmlFor="password">Вкажть пароль</label>
          <Input id="password" type="password" />

          <div>
            <Button>Увійтти</Button>
            <Button><Link to="/registration">Реєстрація</Link></Button>
          </div>
        </form>
      </div>
    </div>
  );
}
