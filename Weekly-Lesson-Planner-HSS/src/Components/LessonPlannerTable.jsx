import Linkify from 'linkify-react';

const LessonPlannerTable = ({ tableData }) => (
    <table border="1" cellPadding="10" style={{ width: '100%', textAlign: 'left' }}>
        <thead>
            <tr>
                <th>General Activity:</th>
                <th>Specific Activity:</th>
                <th>TG/TE Pages:</th>
                <th>Focus Details:</th>
                <th>Reminders/Routines Links:</th>
                <th>Bloom's Tax Level:</th>
                <th>Directed Lesson Phase:</th>
                <th>Notes/Comments:</th>
            </tr>
        </thead>
        <tbody>
            {tableData.map((row) => (
                <tr key={row.specific_activity}>
                    <td>{row.general_activity}</td>
                    <td><strong>{row.specific_activity}</strong></td>
                    <td>{row.tgpages}</td>
                    <td>{row.focus}</td>
                    <td>
                        <Linkify options={{ target: '_blank' }}>
                            {row.remindersroutines}
                        </Linkify>
                    </td>
                    <td>{row.bloomstaxlevel}</td>
                    <td>{row.directedlessonphase}</td>
                    <td>{row.notescomments}</td>
                </tr>
            ))}
        </tbody>
    </table>
);

export default LessonPlannerTable;
