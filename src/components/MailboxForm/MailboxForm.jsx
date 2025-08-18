import { useState } from "react";
import { useNavigate } from "react-router-dom";

const MailboxForm = (props) => {
    const [mailboxData, setMailboxData] = useState({
        boxOwner: "",
        boxSize: ""
    });

    const navigate = useNavigate(); 

    const handleSubmit = (evt) => {
        evt.preventDefault();
        props.addMailbox(mailboxData);  
        navigate("/mailboxes");         
    };

    const handleChange = (evt) => {
        const { name, value } = evt.target;
        setMailboxData({ ...mailboxData, [name]: value });
    };

    return (
        <form onSubmit={handleSubmit}>
            <label>
                Box Owner:
                <input
                    name="boxOwner"
                    type="text"
                    value={mailboxData.boxOwner}
                    onChange={handleChange}
                />
            </label>

            <label>
                Box Size:
                <select
                    name="boxSize"
                    value={mailboxData.boxSize}
                    onChange={handleChange}
                >
                    <option value="">--Choose a size--</option>
                    <option value="Small">Small</option>
                    <option value="Medium">Medium</option>
                    <option value="Large">Large</option>
                </select>
            </label>

            <button type="submit">Create Mailbox</button>
        </form>
    );
};

export default MailboxForm;
