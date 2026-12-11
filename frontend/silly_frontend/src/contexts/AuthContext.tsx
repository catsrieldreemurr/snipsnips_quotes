import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

interface User {
  name: string;
  role: string[];
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean
  login: (userData: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    async function CheckTokens(){
      try{
        const res = await fetch("http://localhost:3000/api_v1/auth/check", {credentials: "include"});

        if(!res.ok){
          setIsLoading(false)
          setUser(null);
          return console.log("Something went wrong");
        }

        const json = await res.json();
        console.log(json);
        setUser({
          name: json.username, 
          role: json.role
        })
      } catch(err){
        console.log(err)
        setUser(null)
      }
      setIsLoading(false)
    }

    CheckTokens();
  }, [])

  const login = (userData: User) => setUser(userData);
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}