export type CellValue = number | null;
export type UserGrid = CellValue[][];

// Props
export interface gridProps{
    number: number[][];
    show: number[][];
    userGrid: UserGrid;
}

// resp
export const grid_resp: number[][] = [
    [ 6, 1, 7, 5, 9, 3, 4, 2, 8 ],
    [ 3, 4, 2, 6, 7, 8, 1, 5, 9 ],
    [ 9, 5, 8, 2, 1, 4, 3, 7, 6 ],
    [ 5, 7, 9, 4, 6, 2, 8, 3, 1 ],
    [ 4, 3, 1, 9, 8, 5, 7, 6, 2 ],
    [ 2, 8, 6, 1, 3, 7, 9, 4, 5 ],
    [ 1, 9, 3, 7, 5, 6, 2, 8, 4 ],
    [ 8, 6, 4, 3, 2, 9, 5, 1, 7 ],
    [ 7, 2, 5, 8, 4, 1, 6, 9, 3 ]
]

export const grid_show: number[][] = [
    [ 1, 0, 0, 1, 1, 0, 0, 0, 1 ],
    [ 0, 0, 1, 1, 1, 1, 0, 0, 1 ],
    [ 1, 0, 1, 0, 0, 0, 1, 0, 1 ],
    [ 1, 1, 1, 1, 0, 0, 1, 0, 0 ],
    [ 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
    [ 1, 0, 0, 0, 1, 0, 0, 0, 1 ],
    [ 0, 0, 0, 1, 0, 0, 1, 0, 1 ],
    [ 1, 1, 0, 0, 0, 0, 1, 0, 0 ],
    [ 0, 0, 1, 0, 0, 0, 0, 0, 1 ] 
]
