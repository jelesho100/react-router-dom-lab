import { Link } from "react-router-dom";
const MailboxList = ({ mailboxes }) => {
    return (
        <main>
            <h2>All Mailboxes</h2>
            {mailboxes.length === 0 && <p>No mailboxes yet.</p>}
            <div className="mailbox-list">
                {mailboxes.map((box) => (
                    <div key={box._id} className="mail-box">
                        <Link to={`/mailboxes/${box._id}`}>
                            Box #{box._id}
                        </Link>
                    </div>
                ))}
            </div>
        </main>
    );
};

export default MailboxList;