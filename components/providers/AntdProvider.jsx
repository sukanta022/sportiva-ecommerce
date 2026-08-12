"use client";

import { ConfigProvider } from "antd";

export default function AntdProvider({ children }) {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#16A34A",
          colorLink: "#16A34A",
          borderRadius: 10,
          fontSize: 15,
        },
      }}
    >
      {children}
    </ConfigProvider>
  );
}