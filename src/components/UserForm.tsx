import  { Component, ChangeEvent, FormEvent } from "react";
type State = {
  name: string;
  email: string;
  age: string;
  error: string;
  submitted: boolean;
};
export default class UserForm extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      name: "",
      email: "",
      age: "",
      error: "",
      submitted: false,
    };
  }
  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    this.setState({
      [name]: value,
    } as unknown as Pick<State, keyof State>);
  };
  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const { name, email, age } = this.state;
    if (!email.includes("@")) {
      this.setState({ error: "⚠️ Email không hợp lệ", submitted: false });
      return;
    }
    if (Number(age) < 0) {
      this.setState({ error: "⚠️ Tuổi không được âm", submitted: false });
      return;
    }
    this.setState({ error: "", submitted: true });
  };
  handleReset = () => {
    this.setState({
      name: "",
      email: "",
      age: "",
      error: "",
      submitted: false,
    });
  };
  render() {
    const { name, email, age, error, submitted } = this.state;
    return (
      <div style={{ maxWidth: "400px", margin: "20px auto", padding: "20px", border: "2px solid #333", borderRadius: "10px" }}>
        <h2> Nhập thông tin người dùng</h2>
        <form onSubmit={this.handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Họ tên"
            value={name}
            onChange={this.handleChange}
            style={{ display: "block", width: "100%", margin: "8px 0", padding: "10px", background: "aqua", border: "none", borderRadius: "5px" }}
          />
          <input
            type="text"
            name="email"
            placeholder="Email"
            value={email}
            onChange={this.handleChange}
            style={{ display: "block", width: "100%", margin: "8px 0", padding: "10px", background: "aqua", border: "none", borderRadius: "5px" }}
          />
          <input
            type="number"
            name="age"
            placeholder="Tuổi"
            value={age}
            onChange={this.handleChange}
            style={{ display: "block", width: "100%", margin: "8px 0", padding: "10px", background: "aqua", border: "none", borderRadius: "5px" }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "10px" }}>
            <button type="submit" style={{ padding: "10px 20px", background: "#0d6efd", color: "white", border: "none", borderRadius: "5px" }}>
              Gửi
            </button>
            <button type="button" onClick={this.handleReset} style={{ padding: "10px 20px", background: "#0d6efd", color: "white", border: "none", borderRadius: "5px" }}>
              Xóa tất cả
            </button>
          </div>
        </form>
        {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
        {submitted && !error && (
          <div style={{ marginTop: "15px", padding: "15px", background: "#e9f5ff", borderRadius: "5px" }}>
            <h3>✅ Thông tin đã nhập:</h3>
            <p>Họ tên: {name}</p>
            <p>Email: {email}</p>
            <p>Tuổi: {age}</p>
          </div>
        )}
      </div>
    );
  }
}
