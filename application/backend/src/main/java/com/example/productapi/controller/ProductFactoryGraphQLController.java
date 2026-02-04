package com.example.productapi.controller;

import com.example.productapi.dto.graphl.ProductFactoryInput;
import com.example.productapi.entity.ProductFactory;
import com.example.productapi.facade.ProductFactoryFacade;
import lombok.RequiredArgsConstructor;
import org.springframework.graphql.data.method.annotation.Argument;
import org.springframework.graphql.data.method.annotation.MutationMapping;
import org.springframework.graphql.data.method.annotation.QueryMapping;
import org.springframework.stereotype.Controller;

import java.util.List;

@Controller
@RequiredArgsConstructor
public class ProductFactoryGraphQLController {

    private final ProductFactoryFacade productFactoryFacade;

    @QueryMapping
    public List<ProductFactory> factories() {
        return productFactoryFacade.getAllFactories();
    }

    @QueryMapping
    public ProductFactory factory(@Argument Long id) {
        return productFactoryFacade.getFactoryById(id).orElse(null);
    }

    @MutationMapping
    public ProductFactory createFactory(@Argument ProductFactoryInput input) {
        return productFactoryFacade.createFactory(input);
    }

    @MutationMapping
    public Boolean deleteFactory(@Argument Long id) {
        return productFactoryFacade.deleteFactory(id);
    }
}
