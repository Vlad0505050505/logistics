import { Button, Input } from "antd";
import { useState } from "react";


export default function Registration() {
  const [selctType, setSelectType] = useState<"typ1" | "typ2">("typ1");
  const [value, setValue] = useState<string>();
  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-2xl mb-4">Реєстрація</h2>
      <div className="max-w-md mx-auto">
        <form className="space-y-3">
          

          <label htmlFor="o1">Вантажоперевізник</label>
          <Input
            id="o1"
            type="radio"
            name="choices"
            value="option1"
            checked={value === "option1"}
            onChange={(e) => setValue(e.target.value)}
          />

          <label htmlFor="o2">Вантажовідпрвник</label>
          <Input
            id="o2"
            type="radio"
            name="choices"
            value="option2"
            checked={value === "option2"}
            onChange={(e) => setValue(e.target.value)}
          />

          <label>
            Фізична особа
            <Input
              type="radio"
              name="selector"
              value="typ1"
              checked={selctType === "typ1"}
              onChange={() => setSelectType("typ1")}
            />
          </label>

          <label>
            Юридична особа
            <Input
              type="radio"
              name="selector"
              value="typ"
              checked={selctType === "typ2"}
              onChange={() => setSelectType("typ2")}
            />
          </label>

          {selctType == "typ1" && (
            <div>
              <label htmlFor="name">Вкажть ім'я</label>
              <Input id="name" type="text" />
              <label htmlFor="lastName">Вкажть фамілію</label>
              <Input id="lastName" type="text" />
            </div>
          )}

          {selctType == "typ2" && (
            <div>
              <label htmlFor="nameCompany">Вкажть назву компанії</label>
              <Input id="nameCompany" type="text" />
            </div>
          )}

          <label htmlFor="email">Вкажіть електроннау пошту </label>
          <Input id="email" type="email" />

          <label htmlFor="password">Вкажть пароль</label>
          <Input id="password" type="password" />

          <label htmlFor="confirmPassword">Повторіть пароль пароль</label>

          <Input id="confirmPassword" type="password" />

          <div>
            <Button>Увійтти</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
