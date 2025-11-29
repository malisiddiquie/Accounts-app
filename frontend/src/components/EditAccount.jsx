import React, { useState, useEffect } from 'react';
import { Form, Button, Modal } from 'react-bootstrap';
import axios from 'axios';

const EditAccount = ({ show, handleClose, account, handleAccountUpdated }) => {
  const [nameofaccount, setName] = useState('');
  const [natureofaccounts, setNature] = useState('A');

  useEffect(() => {
    if (account) {
      setName(account.nameofaccount);
      setNature(account.natureofaccounts);
    }
  }, [account]);

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:8000/api/accounts/${account.id}/`, {
      nameofaccount,
      natureofaccounts
    })
    .then(response => {
      handleAccountUpdated(response.data);
      handleClose();
    })
    .catch(error => {
      console.error('Error updating account:', error);
    });
  };

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Edit Account</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Name of Account</Form.Label>
            <Form.Control 
              type="text" 
              value={nameofaccount} 
              onChange={(e) => setName(e.target.value)} 
              required 
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Nature of Account</Form.Label>
            <Form.Select 
              value={natureofaccounts} 
              onChange={(e) => setNature(e.target.value)}
            >
              <option value="A">Assets</option>
              <option value="L">Liabilities</option>
              <option value="C">Capital</option>
              <option value="R">Revenue</option>
              <option value="E">Expense</option>
            </Form.Select>
          </Form.Group>
          <Button variant="primary" type="submit">
            Update
          </Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default EditAccount;
