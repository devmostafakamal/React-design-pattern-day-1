import UserProfile from "./components/messy-way/UserProfile";
import UserProfileContainer from "./components/with-pattern/UserProfileContainer";

function App() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <UserProfileContainer userId={2} />
    </div>
  );
}

export default App;
