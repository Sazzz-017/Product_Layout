package com.example.UI5_Connection.service;

import com.example.UI5_Connection.model.Product;
import com.example.UI5_Connection.repository.MyRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {
    @Autowired
    MyRepo myRepo;

    public List<Product> getAllProduct(){
        return myRepo.findAll();
    }

    public Product addEmployee(Product product){
        return myRepo.save(product);
    }
}
