package com.example.UI5_Connection.repository;

import com.example.UI5_Connection.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MyRepo extends JpaRepository<Product,Integer> {
}
