package com.nsa.pocker.catalog;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class CatalogController {

    private final CatalogService catalogService;

    public CatalogController(CatalogService catalogService) {
        this.catalogService = catalogService;
    }

    @GetMapping("/api/card-sets")
    public List<CardSetDto> cardSets() {
        return catalogService.cardSets();
    }

    @GetMapping("/api/roles")
    public List<RoleDto> roles() {
        return catalogService.roles();
    }
}
