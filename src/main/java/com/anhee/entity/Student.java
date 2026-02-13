package com.anhee.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

@Entity

public class Student {

	@Id
	private Long id;
	
	private String studentName;
	
	private String studentAaddress;
	
	
	
	
	
	@ManyToOne
	@JoinColumn(name="course id")
	public Course course;
}
