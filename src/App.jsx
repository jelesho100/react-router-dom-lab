// src/App.jsx
import MailboxForm from './components/MailboxForm/MailboxForm.jsx'
import MailboxDetails from './components/MailboxDetails/MailboxDetails.jsx'
import NavBar from './components/NavBar/NavBar.jsx';
import MailboxList from './components/MailboxList/MailboxList.jsx';
import { Route, Routes } from 'react-router-dom';
import { useState } from "react";


const App = () => {
  const [mailboxes, setMailboxes] = useState([]);

  const addMailbox = (mailboxData) => {
    const newId = mailboxes.length + 1;
    const newMailbox = {...mailboxData, _id: newId};
    setMailboxes([...mailboxes, newMailbox])
  }
  return(
    <>
    <NavBar /> 
    <Routes>
    <Route path='/' element={<h1>Mailbox Home</h1>} />
    <Route path='/mailboxes' element={<MailboxList mailboxes={mailboxes} /> } />
    <Route path='/new-mailbox' element={<MailboxForm addMailbox={addMailbox} /> } />
    <Route path='/mailboxes/:mailboxId' element={<MailboxDetails mailboxes={mailboxes} /> } />
    </Routes>
    </>
  )
};

export default App;

