import React, { useState, useEffect } from 'react';
import AccountList from './AccountList';
import { Card } from 'react-bootstrap';
import axios from 'axios';

const ChartOfAccounts = () => {
  const [accounts, setAccounts] = useState([]);

  const fetchAccounts = () => {
    axios.get('http://localhost:8000/api/accounts/')
      .then(response => {
        setAccounts(response.data);
      })
      .catch(error => {
        console.error('Error fetching accounts:', error);
      });
  };

  useEffect(() => {
    fetchAccounts();
  }, []);

  return (
    <Card>
      <Card.Header>
        <h2>Chart of Accounts</h2>
      </Card.Header>
      <Card.Body>
        <AccountList accounts={accounts} setAccounts={setAccounts} />
      </Card.Body>
    </Card>
  );
};

export default ChartOfAccounts;
