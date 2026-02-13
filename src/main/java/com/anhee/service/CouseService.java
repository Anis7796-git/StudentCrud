package com.anhee.service;

import com.anhee.entity.Course;
import com.anhee.exception.CourseNotFoundException;
import com.anhee.repository.ICourseRepo;

public class CouseService implements IcourseService {

	private ICourseRepo courseRepo;
	
	@Override
	public Course getCourseDetails(Long id) {
		
		return  courseRepo.findById(id).orElseThrow(()-> new CourseNotFoundException("invalid id "));
	 	
		 
		 
	}
	

}
