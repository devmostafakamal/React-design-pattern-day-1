// import UserProfile from "./components/messy-way/UserProfile";
// import UserProfileContainer from "./components/with-pattern/UserProfileContainer";

import AutoFocusInput from "./components/AutoFocusInput";
import Budget from "./components/Budget";
import Controlled from "./components/Controlled";
import Counter from "./components/Counter";
import CounterWithRef from "./components/CounterWithRef";
import DragSwapQuestions from "./components/DragSwapQuestions";
import Feedbackform from "./components/Feedbackform";
import Login from "./components/Login";
import OTPInput from "./components/OTPInput";
import SearchBox from "./components/SearchBox";
import Timer from "./components/Timer";
import TodoList from "./components/TodoList";
import TodoList2 from "./components/TodoList2";

function App() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* <UserProfileContainer userId={2} /> */}
      <div>
        <h2>Useage of key in react</h2>
        {/* <TodoList /> */}
        {/* <TodoList2 /> */}
        {/* <DragSwapQuestions /> */}
        {/* <Budget /> */}
        {/* <Login /> */}
        <Counter />
        <Timer />
        {/* <AutoFocusInput />
        <CounterWithRef /> */}
        {/* <Feedbackform /> */}
        {/* <Controlled /> */}
        <OTPInput />
        <SearchBox />
      </div>
    </div>
  );
}

export default App;
