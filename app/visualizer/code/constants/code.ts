
export type CodeLanguage =
  | "c"
  | "cpp"
  | "csharp"
  | "python"
  | "java"
  | "javascript";

export const CODE_TEXT = {
  title: "Code",
  languageLabel: "Language",
  defaultAlgorithm: "Bubble Sort",
};

export const CODE_LANGUAGES: {
  id: CodeLanguage;
  name: string;
  extension: string;
}[] = [
  { id: "c", name: "C", extension: "c" },
  { id: "cpp", name: "C++", extension: "cpp" },
  { id: "csharp", name: "C#", extension: "cs" },
  { id: "python", name: "Python", extension: "py" },
  { id: "java", name: "Java", extension: "java" },
  { id: "javascript", name: "JavaScript", extension: "js" },
];

export const ALGORITHM_CODE: Record<CodeLanguage, string> = {
  c: `#include <stdio.h>

void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
}

int main() {
    int arr[] = {45, 25, 75, 35, 15};
    int n = 5;

    bubbleSort(arr, n);

    return 0;
}`,

  cpp: `#include <iostream>
#include <vector>
using namespace std;

void bubbleSort(vector<int>& arr) {
    int n = arr.size();

    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
            }
        }
    }
}

int main() {
    vector<int> arr = {45, 25, 75, 35, 15};

    bubbleSort(arr);

    return 0;
}`,

  csharp: `using System;

class Program {
    static void BubbleSort(int[] arr) {
        int n = arr.Length;

        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                }
            }
        }
    }

    static void Main() {
        int[] arr = { 45, 25, 75, 35, 15 };
        BubbleSort(arr);
    }
}`,

  python: `def bubble_sort(arr):
    n = len(arr)

    for i in range(n - 1):
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = (
                    arr[j + 1],
                    arr[j]
                )

    return arr


arr = [45, 25, 75, 35, 15]
bubble_sort(arr)`,

  java: `public class Main {

    static void bubbleSort(int[] arr) {
        int n = arr.length;

        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                }
            }
        }
    }

    public static void main(String[] args) {
        int[] arr = {45, 25, 75, 35, 15};
        bubbleSort(arr);
    }
}`,

  javascript: `function bubbleSort(arr) {
    const n = arr.length;

    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] =
                    [arr[j + 1], arr[j]];
            }
        }
    }

    return arr;
}

const arr = [45, 25, 75, 35, 15];
bubbleSort(arr);`,
};
