package com.anhee.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.anhee.entity.Course;

public interface ICourseRepo extends JpaRepository<Course, Long> {

}


