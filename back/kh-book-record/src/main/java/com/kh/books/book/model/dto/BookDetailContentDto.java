package com.kh.books.book.model.dto;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Getter
@Setter
@NoArgsConstructor
public class BookDetailContentDto {
	private String bookIntroduction;
	private String bookSummary;
	private String tableOfContents;
}
