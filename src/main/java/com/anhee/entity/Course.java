package com.anhee.entity;

import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;

public class Course {

	@Id
	private Long id;
	
	private String cousreName;
	
	private String facultyName;
	
	private Double courseFee;
	

	
	@OneToMany(mappedBy = "course", cascade = CascadeType.ALL)
	private List<Student> student;

}
