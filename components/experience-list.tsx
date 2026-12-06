import { experience } from "@/components/site-data"

export function ExperienceList() {
  return (
    <table className="ledger">
      <caption className="sr-only">Work experience, most recent first</caption>
      <thead className="sr-only">
        <tr>
          <th scope="col">Period</th>
          <th scope="col">Organisation and role</th>
          <th scope="col">Work</th>
        </tr>
      </thead>
      <tbody>
        {experience.map((item) => (
          <tr key={`${item.company}-${item.period}`}>
            <th scope="row">{item.period}</th>
            <td>
              {item.company}
              <span>{item.role}</span>
            </td>
            <td>{item.text}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
