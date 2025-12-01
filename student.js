
    function loadData(){
        let stable = `<table border="1">
                        <thead>
                            <tr>
                                <th style="width:50px">S#</th>
                                <th style="width:100px">Student ID</th>
                                <th style="width:300px">Student Name</th>
                                <th style="width:75px">S1</th>
                                <th style="width:75px">S2</th>
                                <th style="width:75px">S3</th>
                                <th style="width:75px">S4</th>
                                <th style="width:75px">S5</th>
                                <th style="width:75px">Total</th>
                                <th style="width:75px">Average</th>
                                <th style="width:75px">Grade</th>
                                <th></th>
                            </tr>
                        </thead>`;
        for(i=0; i< students.length; i++){
            const student = students[i];
            const total = student.s1 + student.s2 + student.s3 + student.s4 + student.s5;
            const avg = total / 5;

            let grade = "";
            if(avg >= 90) grade = "A+";
            else if(avg >= 80) grade = "A";
            else if(avg >= 70) grade = "B";
            else if(avg >= 60) grade = "C";
            else grade = "Fail";

            stable += `<tr>
                            <td>${i+1}</td>
                            <td>${student.id}</td>
                            <td style="text-align:left">${student.name}</td>
                            <td>${student.s1}</td>
                            <td>${student.s2}</td>
                            <td>${student.s3}</td>
                            <td>${student.s4}</td>
                            <td>${student.s5}</td>
                            <td>${total}</td>
                            <td>${avg.toFixed(1)}</td>
                            <td>${grade}</td>
                            <td></td>
                        </tr>`;
        }
        stable +=` </table>`;
        studentdata.innerHTML = stable;
    }