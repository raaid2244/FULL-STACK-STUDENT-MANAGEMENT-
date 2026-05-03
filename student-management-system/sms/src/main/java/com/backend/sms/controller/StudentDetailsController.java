package com.backend.sms.controller;

import com.backend.sms.model.StudentDetails;
import com.backend.sms.service.StudentDetailsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "${frontend_url}")
@RequestMapping("/api")
public class StudentDetailsController {

    @Autowired
    StudentDetailsService studentDetailsService;

    @PostMapping("/student_management")
    public StudentDetails saveStudentDetails(@RequestBody StudentDetails studentDetails) {
        System.out.println("POST HIT: " + studentDetails.getFirstName());
        return studentDetailsService.saveStudentDetails(studentDetails);
    }


    @GetMapping("/student_management")
    public Page<StudentDetails> getStudents(
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {

        return studentDetailsService.searchStudents(search, page, size);
    }





    @GetMapping("/student_management/{id}")
    public StudentDetails getById(@PathVariable int id) {
        StudentDetails students = studentDetailsService.getById(id);
        return students;
    }

    @PutMapping("/student_management/{id}")
    public StudentDetails updateStudent(
            @PathVariable Integer id,
            @RequestBody StudentDetails studentDetails) {

        StudentDetails existing =
                studentDetailsService.getById(id);

        existing.setFirstName(studentDetails.getFirstName());
        existing.setLastName(studentDetails.getLastName());
        existing.setEmail(studentDetails.getEmail());

        return studentDetailsService.saveStudentDetails(existing);
    }



    @DeleteMapping("/student_management/{id}")
    public void deleteById(@PathVariable int id) {
        studentDetailsService.deleteById(id);
    }

    @DeleteMapping("/student_management")
    public void deleteAll() {
        studentDetailsService.deleteAll();
    }
}
