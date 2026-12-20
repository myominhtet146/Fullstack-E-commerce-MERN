import type { RootState } from "@/stores";
import { clearUserInfo } from "@/stores/slices/auth";
import { useCurrentUserQuery } from "@/stores/slices/userApi";
import type React from "react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

interface Props {
  children: React.ReactNode;
}

function IsLogin({ children }: Props) {
  const userInfo = useSelector((state: RootState) => state.auth.userInfo);
  const { isError } = useCurrentUserQuery();
  const navigate = useNavigate();
  const dispatch = useDispatch()

  useEffect(() => {
    if (!userInfo || isError) {
      navigate("/");
      dispatch(clearUserInfo())
    }
  }, [userInfo]);

  return <div>{children}</div>;
}

export default IsLogin;
