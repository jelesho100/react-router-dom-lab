import { useParams } from "react-router-dom";
import { Link } from 'react-router-dom'

const MailboxDetails = (props) => {
    const { mailboxId } = useParams();

    const selectedBox = props.mailboxes.find(
        (box) => box._id === Number(mailboxId)
    );

    if (!selectedBox) {
        return (
            <main>
                <h2>Mailbox Details</h2>
                <p>Mailbox Not Found!</p>
                <p>
                    <Link to="/mailboxes">Back to Mailboxes</Link>
                </p>
            </main>
        );
    }

    return (
        <main>
            <h2>Mailbox Details</h2>
            <p>Box #:{selectedBox._id}</p>
            <p>Owner: {selectedBox.boxOwner}</p>
            <p>Size:{selectedBox.boxSize}</p>

            <p>
                <Link to="/mailboxes">Back to Mailboxes</Link>
            </p>
        </main>
    );
};

export default MailboxDetails;