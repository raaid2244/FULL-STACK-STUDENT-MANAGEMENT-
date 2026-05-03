package com.backend.sms.service;

import com.backend.sms.model.StudentDetails;
import com.backend.sms.repository.StudentDetailsRepository;
import jakarta.transaction.Transactional;
import org.springframework.data.domain.Page;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@Transactional
public class StudentDetailsService {

    @Autowired
    private StudentDetailsRepository studentDetailsRepository;

    public Page<StudentDetails> searchStudents(String keyword, int page, int size) {
        Pageable pageable = PageRequest.of(page, size);

        if (keyword == null || keyword.trim().isEmpty()) {
            return studentDetailsRepository.findAll(pageable);
        }

        return studentDetailsRepository
                .findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCase(
                        keyword, keyword, pageable
                );
    }

    public Page<StudentDetails> getStudentsPaginated(int page, int size) {
        Pageable  pageable = PageRequest.of(page, size);
        return studentDetailsRepository.findAll(pageable);
    }

    public StudentDetails saveStudentDetails(StudentDetails studentDetails) {
        return studentDetailsRepository.save(studentDetails);
    }


    public StudentDetails getById(Integer id) {
        return studentDetailsRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found with id " + id));
    }

    public StudentDetails updateStudent(Integer id, StudentDetails newData) {

        StudentDetails existing = getById(id);

        existing.setFirstName(newData.getFirstName());
        existing.setLastName(newData.getLastName());
        existing.setEmail(newData.getEmail());

        return studentDetailsRepository.save(existing);
    }

    public void deleteById(Integer id) {
        studentDetailsRepository.deleteById(id);
    }

    public void deleteAll() {
        studentDetailsRepository.deleteAll();
    }
}

