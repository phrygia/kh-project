import { createContext, useContext, useEffect, useState } from "react";
// import { getMe } from "../features/member/memberApi";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // TODO: 내 정보 API(getMe)를 연결하면 초기값을
  // localStorage.getItem("accessToken") !== null 로 되돌리기
  const [check, setCheck] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("accessToken")) {
      return;
    }
    // getMe()
    //   .then((res) => {
    //     console.log(res);
    //     setUser(res.data);
    //   })
    //   .catch((err) => {
    //     if (localStorage.getItem("accessToken")) {
    //       localStorage.removeItem("accessToken");
    //       localStorage.removeItem("refreshToken");
    //     }
    //   })
    //   .finally(() => setCheck(false));
  }, []);

  const login = (data) => {
    localStorage.setItem("accessToken", data.accessToken);
    localStorage.setItem("refreshToken", data.refreshToken);
    setUser({
      memberId: data.memberId,
      memberName: data.memberName,
      role: data.role,
    });
  };

  const logout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, check }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
