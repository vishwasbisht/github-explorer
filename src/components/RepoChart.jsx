import { Bar } from 'react-chartjs-2'
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale } from 'chart.js'
ChartJS.register(BarElement, CategoryScale, LinearScale)

export default function RepoChart({repos}){
  const data={
    labels:repos.map(r=>r.name),
    datasets:[{label:'Stars', data:repos.map(r=>r.stargazers_count)}]
  }
  return <div className="bg-white p-4 rounded shadow"><Bar data={data} /></div>
}