package com.nsa.booking;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Entity
@Table(name = "office_layout_element")
@Getter
@Setter
@NoArgsConstructor
public class OfficeLayoutElement {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "office_id", nullable = false)
    private Office office;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private LayoutElementType type;

    @Column(nullable = false, precision = 5, scale = 2)
    private BigDecimal x;

    @Column(nullable = false, precision = 5, scale = 2)
    private BigDecimal y;

    @Column(nullable = false, precision = 5, scale = 2)
    private BigDecimal width;

    @Column(nullable = false, precision = 5, scale = 2)
    private BigDecimal height;

    @Column
    private String label;

    @Column(nullable = false, precision = 5, scale = 2)
    private BigDecimal rotation = BigDecimal.ZERO;
}
