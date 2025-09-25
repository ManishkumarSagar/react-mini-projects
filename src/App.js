import logo from './logo.svg';
import './App.css';
import Counterapp from './components/counterapp';
import Todolist from './components/to-do-list';
import Notesapp from './components/notesapp';
import Githubfinder from './components/githubfinder';

function App() {
  return (
    <>
    {<Counterapp/>}
    {<Todolist/>}
    {<Notesapp/>}
    {<Githubfinder/>}
    </>
  );
}

export default App;
