package com.example.UI5_Connection.controller;

import com.example.UI5_Connection.model.Product;
import com.example.UI5_Connection.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "*")
public class ProductController {
    @Autowired
    ProductService productService;

    @GetMapping
    public List<Product> getAllProducts(){ return productService.getAllProduct();}

    @PostMapping
    public Product addProduct(@RequestBody Product product){
        return productService.addEmployee(product);
    }
}
