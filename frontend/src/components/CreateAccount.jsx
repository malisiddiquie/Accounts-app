import React, { useState } from 'react';
import { Form, Button, Modal } from 'react-bootstrap';
import axios from 'axios';

const CreateAccount = ({ show, handleClose, handleAccountCreated }) => {
  const [nameofaccount, setName] = useState('');
  const [natureofaccounts, setNature] = useState('A');

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('http://localhost:8000/api/accounts/', {
      nameofaccount,
      natureofaccounts
    })
    .then(response => {
      handleAccountCreated(response.data);
      handleClose();
    })
    .catch(error => {
      console.error('Error creating account:', error);
    });
  };

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Create Account</Modal.Title>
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
            Create
          </Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default CreateAccount;
