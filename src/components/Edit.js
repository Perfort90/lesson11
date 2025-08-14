import { useState } from "react";

function Edit({ oldName, editWeather }) {
  const [isEdit, setIsEdit] = useState(false);
  const [nextName, setNextName] = useState(oldName);

  const onSubmit = (e) => {
    e.preventDefault();
    const q = (nextName ?? "").toString().trim();
    if (!q) return;                  
    editWeather(oldName, q);         
    setIsEdit(false);               
  };

  return (
    <div>
      <button type="button" onClick={() => setIsEdit(v => !v)}>
        {isEdit ? "Скрыть" : "Редактировать"}
      </button>

      {isEdit && (
        <form className="edit" onSubmit={onSubmit}>
          <input 
            type="text"
            placeholder="Новый город"
                             
            onChange={(e) => setNextName(e.target.value)}
          />
          <button type="submit">Обновить</button> { }
        </form>
      )}
    </div>
  );
}

export default Edit;
