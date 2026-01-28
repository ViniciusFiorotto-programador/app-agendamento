import { createContext, useState } from "react";

export const UserContext = createContext();

export function UserProvider({ children }) {
  const [userInfo, setUserInfo] = useState(null);
  // userInfo será:
  // { uid, email, role }

  const setUser = (data) => {
    setUserInfo(data);
  };

  const logoutUser = () => {
    setUserInfo(null);
  };

  return (
    <UserContext.Provider
      value={{
        userInfo,
        setUser,
        logoutUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}


