package com.saddushan.FullStack_Backend.repository;

import com.saddushan.FullStack_Backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long>
{

}
