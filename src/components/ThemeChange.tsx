import React, { Component } from "react";
type State = {
  isDarkMode: boolean;
};
export default class ThemeChange extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      isDarkMode: false, 
    };
  }
  toggleTheme = () => {
    this.setState((prevState) => ({
      isDarkMode: !prevState.isDarkMode,
    }));
  };
  render() {
    const { isDarkMode } = this.state;
    const themeStyle = {
      backgroundColor: isDarkMode ? "#222" : "#fff",
      color: isDarkMode ? "#fff" : "#000",
      minHeight: "500px",
      display: "flex",
      flexDirection: "column" as const,
      justifyContent: "center",
      alignItems: "center",
      transition: "all 0.3s ease",
    };
    return (
      <div style={themeStyle}>
        <h2>
          {isDarkMode ? "🌙 Chế độ Tối đang bật" : "☀️ Chế độ Sáng đang bật"}
        </h2>
        <button
          onClick={this.toggleTheme}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer",
            fontWeight: "bold",
            backgroundColor: isDarkMode ? "#0dcaf0" : "#0d6efd",
            color: "#fff",
          }}
        >
          Chuyển theme
        </button>
      </div>
    );
  }
}
