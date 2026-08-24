package com.nsa.booking;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Entity
@Table(name = "desk")
@Getter
@Setter
@NoArgsConstructor
public class Desk {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "office_id", nullable = false)
    private Office office;

    @Column(nullable = false)
    private String code;

    @Column(nullable = false, precision = 5, scale = 2)
    private BigDecimal x;

    @Column(nullable = false, precision = 5, scale = 2)
    private BigDecimal y;

    @Column(nullable = false, precision = 5, scale = 2)
    private BigDecimal width;

    @Column(nullable = false, precision = 5, scale = 2)
    private BigDecimal height;

    @Column(name = "permanent_owner_name")
    private String permanentOwnerName;
}
