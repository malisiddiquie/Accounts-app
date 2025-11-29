import React, { useState } from 'react';
import { Table, Button } from 'react-bootstrap';
import axios from 'axios';
import CreateAccount from './CreateAccount';
import EditAccount from './EditAccount';

const AccountList = ({ accounts, setAccounts }) => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState(null);

  const handleAccountCreated = (newAccount) => {
    setAccounts([...accounts, newAccount]);
  };

  const handleAccountUpdated = (updatedAccount) => {
    setAccounts(accounts.map(account => account.id === updatedAccount.id ? updatedAccount : account));
  };

  const handleDelete = (id) => {
    axios.delete(`http://localhost:8000/api/accounts/${id}/`)
      .then(() => {
        setAccounts(accounts.filter(account => account.id !== id));
      })
      .catch(error => {
        console.error('Error deleting account:', error);
      });
  };

  const handleEdit = (account) => {
    setSelectedAccount(account);
    setShowEditModal(true);
  };

  return (
    <div>
      <Button variant="primary" className="mb-3" onClick={() => setShowCreateModal(true)}>
        Create Account
      </Button>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Nature</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {accounts.map(account => (
            <tr key={account.id}>
              <td>{account.accountcode}</td>
              <td>{account.nameofaccount}</td>
              <td>{account.natureofaccounts}</td>
              <td>
                <Button variant="info" size="sm" className="me-2" onClick={() => handleEdit(account)}>Edit</Button>
                <Button variant="danger" size="sm" onClick={() => handleDelete(account.id)}>Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <CreateAccount 
        show={showCreateModal} 
        handleClose={() => setShowCreateModal(false)}
        handleAccountCreated={handleAccountCreated}
      />
      {selectedAccount && (
        <EditAccount
          show={showEditModal}
          handleClose={() => setShowEditModal(false)}
          account={selectedAccount}
          handleAccountUpdated={handleAccountUpdated}
        />
      )}
    </div>
  );
};

export default AccountList;
