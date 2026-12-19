import { useState } from 'react';

function Customer({ name, email, onDeleteCustomer, onEditCustomer }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(name);
  const [editEmail, setEditEmail] = useState(email);

  const handleSave = () => {
    onEditCustomer({
      name: editName,
      email: editEmail
    });

    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div>
        <input
          value={editName}
          onChange={(e) => setEditName(e.target.value)}
        />

        <input
          value={editEmail}
          onChange={(e) => setEditEmail(e.target.value)}
        />

        <button onClick={handleSave}>Save</button>

        <button onClick={() => setIsEditing(false)}>
          Cancel
        </button>
      </div>
    );
  }

  return (
    <div>
      <h3>{name}</h3>
      <p>{email}</p>

      <button onClick={() => setIsEditing(true)}>
        Edit Customer
      </button>

      <button onClick={onDeleteCustomer}>
        Delete Customer
      </button>
    </div>
  );
}

export default Customer;