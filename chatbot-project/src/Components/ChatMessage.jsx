import RobotProfileImage from '../assets/robot.png';
import UserProfileImage from '../assets/profile-1.jpg';
import dayjs from 'dayjs';
import './Message.css'

export function ChatMessage({ message, sender, time }) {
  //const message = props.message;
  //const sender = props.sender;

  //const {message, sender} = props
  /*
        if (sender === "robot") {
          return (
            <div>
              <img src="./robot.png" width="30" />
              {message}
            </div>
          );
        }
        */
  return (
    <div
      className={sender === "user" ? "chat-message-user" : "chat-message-robot"}
    >
      {sender === "robot" && (
        <img src={RobotProfileImage} className="chat-profile" />
      )}
      <div className="chat-message">{message} 
        {time && (
          <div className="chat-message-time">
            {dayjs(time).format('h:mma')}
          </div>
        )}

      </div>
      {sender === "user" && <img src={UserProfileImage} className="chat-profile user-profile" />}
    </div>
  );
}